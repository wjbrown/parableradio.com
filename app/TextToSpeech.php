<?php

class TextToSpeech
{

    private $polly;

    public function __construct($polly)
    {
        $this->polly = $polly;
    }

    public function convert($text, $options = [])
    {
        $defaults = [
            'OutputFormat' => 'mp3',
            'TextType'     => 'ssml',
//            'VoiceId'      => 'Salli',
            'VoiceId'      => 'Matthew',
            'Engine'       => 'neural',
        ];

        $options = array_merge($defaults, $options);

        $options['Text'] = '<speak><amazon:domain name="conversational">' . $text . '</amazon:domain></speak>';

        $result = $this->polly->synthesizeSpeech($options);
            
        return $result->get('AudioStream')->getContents();
    }

}